#!/usr/bin/env python3
"""Read-only heuristic scanner. No network, subprocess, secret values or approval verdict."""
import argparse
import json
import os
import plistlib
import re
from pathlib import Path

SKIP = {'.git', '.dart_tool', 'node_modules', 'Pods', 'DerivedData', '.build', '.venv', '__pycache__', 'build'}
SUFFIXES = {'.swift', '.m', '.mm', '.dart', '.js', '.jsx', '.ts', '.tsx', '.plist', '.xcprivacy', '.entitlements', '.pbxproj', '.xcconfig', '.yaml', '.yml', '.json', '.lock', '.gradle'}
PATTERNS = {
    'POSSIBLE_PLACEHOLDER': (r'\b(?:coming soon|under construction|not implemented|đang phát triển|chưa triển khai)\b', '2.1 / 4.2', 'Verify exposed user-facing flow; comments and localization may be benign.'),
    'POSSIBLE_SECRET': (r'-----BEGIN (?:[A-Z ]+ )?PRIVATE KEY-----|\b(?:api[_-]?key|client[_-]?secret|access[_-]?token)\s*[:=]\s*[\"\'][^\"\'\n]{12,}[\"\']', '5.1 / security', 'Inspect privately; rotate confirmed exposed secrets. Values deliberately not reported.'),
    'AI_INTEGRATION': (r'\b(?:OpenAI|Anthropic|Gemini|FoundationModels|SystemLanguageModel)\b|api\.openai\.com', '5.1.2(i)', 'Trace actual AI data destinations, consent, fallback and disclosures.'),
    'TRACKING_OR_ADS': (r'\b(?:ATTrackingManager|ASIdentifierManager|GoogleMobileAds|AdMob|AppTrackingTransparency|AdvertisingIdentifier)\b', '5.1 / 2.5.18', 'Verify actual tracking, consent, age/sensitive data restrictions and SDK behavior.'),
    'PAYMENT': (r'\b(?:StoreKit|SKPaymentQueue|PurchaseManager|RevenueCat|Stripe|in_app_purchase)\b', '3.1', 'Classify goods and storefronts; verify purchase/restore and applicable exceptions.'),
    'AUTHENTICATION': (r'\b(?:SignInWithApple|ASAuthorizationAppleIDProvider|GoogleSignIn|FirebaseAuth|sign_in_with_apple)\b', '4.8 / 5.1.1', 'Verify login requirements, equivalent option, deletion and exceptions.'),
    'HEALTH': (r'\b(?:HealthKit|HKHealthStore|healthkit|medical diagnosis)\b', '1.4 / 5.1.3', 'Verify intended use, regulatory status and health data flows.'),
    'REMOTE_CONFIGURATION': (r'\b(?:RemoteConfig|remote_config|featureFlag|feature_flag)\b', '2.5.19', 'Confirm all relevant functionality is documented and available to review.'),
}
COMPILED = [(k, re.compile(p, re.I), g, hint) for k, (p,g,hint) in PATTERNS.items()]


def scan(root, max_files=20000, max_bytes=2_000_000):
    root = Path(root).resolve()
    if not root.is_dir():
        raise ValueError('Root must be an existing directory')
    hits, inventory, skipped = [], [], []
    examined = 0
    limited = False
    for base, dirs, files in os.walk(root, followlinks=False):
        dirs[:] = sorted(d for d in dirs if d not in SKIP and not (Path(base)/d).is_symlink())
        for name in sorted(files):
            p = Path(base)/name
            if p.is_symlink():
                continue
            rel = p.relative_to(root).as_posix()
            if p.suffix.lower() in {'.p8','.p12','.pem','.mobileprovision'}:
                hits.append({'id':'SENSITIVE_ARTIFACT', 'path':rel, 'line':None, 'guideline':'5.1 / security', 'status':'UNKNOWN', 'hint':'Check whether this signing/key artifact is appropriately protected; content not read.'})
                continue
            if p.suffix.lower() not in SUFFIXES and name not in {'Podfile','Gemfile'}:
                continue
            if examined >= max_files:
                limited = True
                break
            examined += 1
            try:
                if p.stat().st_size > max_bytes:
                    skipped.append({'path':rel,'reason':'size limit'})
                    continue
                data = p.read_bytes()
                if p.suffix.lower() in {'.plist','.xcprivacy','.entitlements'}:
                    try:
                        obj = plistlib.loads(data)
                        if not isinstance(obj, dict):
                            raise ValueError('Not a dictionary')
                        fields = ['CFBundleIdentifier','CFBundleShortVersionString','CFBundleVersion','MinimumOSVersion','UIDeviceFamily','DTSDKName','UILaunchStoryboardName','UILaunchScreen']
                        inventory.append({'path':rel,'kind':'plist','present_fields':[k for k in fields if k in obj], 'privacy_usage_keys': sorted(k for k in obj if k.startswith('NS') and k.endswith('UsageDescription')), 'manifest_fields':sorted(k for k in obj if k.startswith('NSPrivacy')), 'entitlement_keys':sorted(k for k in obj if k.startswith('com.apple.developer.') or k=='aps-environment')})
                    except (ValueError, TypeError, OverflowError, plistlib.InvalidFileException):
                        skipped.append({'path':rel,'reason':'plist parse failed; manually inspect'})
                if b'\x00' in data:
                    continue
                lines = data.decode('utf-8', errors='replace').splitlines()
                # One hit per rule per file; never emit matched text.
                for rule, regex, guideline, hint in COMPILED:
                    for i, line in enumerate(lines,1):
                        if regex.search(line):
                            hits.append({'id':rule,'path':rel,'line':i,'guideline':guideline,'status':'UNKNOWN','hint':hint})
                            break
            except OSError:
                skipped.append({'path':rel,'reason':'read error'})
        if limited:
            break
    return {'schema_version':1,'mode':'static-heuristic','files_examined':examined,'truncated':limited,'excluded_directory_names':sorted(SKIP),'skipped':skipped,'inventory':inventory,'findings':hits,'limitations':['No runtime, network, signing, dependency-binary, backend or App Store Connect verification.','Hits are candidates, not proven violations. Missing hits are not evidence of compliance.','Ignored build folders: scan an archive/app bundle as its own root for release evidence.']}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('root',type=Path)
    parser.add_argument('--output',type=Path,help='New JSON report path; existing file is never overwritten')
    parser.add_argument('--max-files',type=int,default=20000)
    parser.add_argument('--max-bytes',type=int,default=2_000_000)
    args=parser.parse_args()
    if args.max_files<1 or args.max_bytes<1:
        parser.error('Limits must be positive')
    try:
        result=scan(args.root,args.max_files,args.max_bytes)
        report=json.dumps(result,ensure_ascii=False,indent=2)+'\n'
        if args.output:
            with args.output.open('x',encoding='utf-8') as f:
                f.write(report)
        else:
            print(report,end='')
    except (ValueError,OSError) as exc:
        parser.error(str(exc))

if __name__=='__main__':
    main()
