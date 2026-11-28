import json
import plistlib
import tempfile
import unittest
from pathlib import Path
from preflight import scan

class ScannerTests(unittest.TestCase):
    def test_candidates_redact_values(self):
        with tempfile.TemporaryDirectory() as d:
            root=Path(d)
            secret='sensitive-example-token-1234'
            (root/'App.swift').write_text(f'let api_key = "{secret}"\n// coming soon\nimport FoundationModels\n')
            result=scan(root)
            self.assertTrue({'POSSIBLE_SECRET','POSSIBLE_PLACEHOLDER','AI_INTEGRATION'} <= {h['id'] for h in result['findings']})
            self.assertNotIn(secret,json.dumps(result))
            self.assertTrue(all(h['status']=='UNKNOWN' for h in result['findings']))
    def test_binary_plist(self):
        with tempfile.TemporaryDirectory() as d:
            root=Path(d)
            (root/'Info.plist').write_bytes(plistlib.dumps({'CFBundleIdentifier':'org.test.app','NSCameraUsageDescription':'Test'},fmt=plistlib.FMT_BINARY))
            result=scan(root)
            self.assertIn('CFBundleIdentifier',result['inventory'][0]['present_fields'])
            self.assertIn('NSCameraUsageDescription',result['inventory'][0]['privacy_usage_keys'])
    def test_excluded_and_symlink(self):
        with tempfile.TemporaryDirectory() as d:
            root=Path(d)
            (root/'node_modules').mkdir()
            (root/'node_modules'/'bad.js').write_text('coming soon')
            (root/'a.swift').symlink_to(root/'node_modules'/'bad.js')
            self.assertEqual(scan(root)['files_examined'],0)
    def test_limit(self):
        with tempfile.TemporaryDirectory() as d:
            root=Path(d)
            (root/'a.swift').write_text('hello')
            (root/'b.swift').write_text('hello')
            self.assertTrue(scan(root,max_files=1)['truncated'])
    def test_sensitive_artifact_not_read(self):
        with tempfile.TemporaryDirectory() as d:
            root=Path(d)
            (root/'AuthKey.p8').write_text('secret material')
            result=scan(root)
            self.assertEqual(result['findings'][0]['id'],'SENSITIVE_ARTIFACT')
            self.assertNotIn('secret material',json.dumps(result))
    def test_bad_plist_unknown(self):
        with tempfile.TemporaryDirectory() as d:
            root=Path(d)
            (root/'Info.plist').write_text('not a plist')
            self.assertTrue(scan(root)['skipped'])

if __name__=='__main__':
    unittest.main()
