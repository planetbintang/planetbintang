#!/usr/bin/env python3
"""
Unit Tests for Memory Leak Detector
"""

import unittest
import sys
from pathlib import Path

# Add parent directory to path
sys.path.insert(0, str(Path(__file__).parent.parent))

from main import Memory_Leak_DetectorHandler

class TestMemory_Leak_Detector(unittest.TestCase):
    """Test cases for Memory Leak Detector"""
    
    def setUp(self):
        self.handler = Memory_Leak_DetectorHandler()
    
    def tearDown(self):
        if self.handler.enabled:
            self.handler.shutdown()
    
    def test_init(self):
        """Test initialization"""
        result = self.handler.init()
        self.assertTrue(result)
        self.assertTrue(self.handler.enabled)
    
    def test_run(self):
        """Test running"""
        self.handler.init()
        result = self.handler.run()
        self.assertTrue(result)
    
    def test_shutdown(self):
        """Test shutdown"""
        self.handler.init()
        result = self.handler.shutdown()
        self.assertTrue(result)
        self.assertFalse(self.handler.enabled)
    
    def test_get_status(self):
        """Test get status"""
        self.handler.init()
        status = self.handler.get_status()
        self.assertIn('name', status)
        self.assertEqual(status['name'], "Memory Leak Detector")

if __name__ == '__main__':
    unittest.main()
