#!/usr/bin/env node

// Test script to verify theme and language functionality
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('🔍 Testing theme and language implementation...\n');

// Check if translation file exists
const translationsPath = path.join(__dirname, 'src/lib/translations.ts');
if (fs.existsSync(translationsPath)) {
  console.log('✅ Translation file exists');
} else {
  console.log('❌ Translation file missing');
}

// Check if context files exist
const themeContextPath = path.join(__dirname, 'src/context/ThemeContext.tsx');
const languageContextPath = path.join(__dirname, 'src/context/LanguageContext.tsx');

if (fs.existsSync(themeContextPath)) {
  console.log('✅ ThemeContext exists');
} else {
  console.log('❌ ThemeContext missing');
}

if (fs.existsSync(languageContextPath)) {
  console.log('✅ LanguageContext exists');
} else {
  console.log('❌ LanguageContext missing');
}

// Check if Layout has theme and language toggles
const layoutPath = path.join(__dirname, 'src/components/Layout.tsx');
if (fs.existsSync(layoutPath)) {
  const layoutContent = fs.readFileSync(layoutPath, 'utf8');
  if (layoutContent.includes('toggleTheme') && layoutContent.includes('toggleLanguage')) {
    console.log('✅ Layout has theme and language toggles');
  } else {
    console.log('❌ Layout missing theme or language toggles');
  }
}

// Check if pages use translation
const pages = ['HomePage.tsx', 'FieldDetailsPage.tsx', 'FootballLandingPage.tsx', 'FootballListingPage.tsx', 'PadelListingPage.tsx'];
pages.forEach(page => {
  const pagePath = path.join(__dirname, 'src/pages', page);
  if (fs.existsSync(pagePath)) {
    const content = fs.readFileSync(pagePath, 'utf8');
    if (content.includes('useLanguage') || content.includes('lang ===')) {
      console.log(`✅ ${page} has language support`);
    } else {
      console.log(`❌ ${page} missing language support`);
    }
  }
});

console.log('\n🎯 Expected behavior:');
console.log('1. Theme toggle (☀️/🌙) in header switches between dark/light modes');
console.log('2. Language toggle (عربي/EN) in header switches between Arabic/English');
console.log('3. Arabic should be RTL direction, English should be LTR');
console.log('4. All 4 combinations should work: Arabic dark, Arabic light, English dark, English light');
console.log('5. Theme and language preferences should persist in localStorage');

console.log('\n📱 Test these scenarios:');
console.log('- Visit / in Arabic dark mode');
console.log('- Switch to English, verify text changes and LTR direction');
console.log('- Switch to light mode, verify theme changes');
console.log('- Refresh page, verify preferences persist');
console.log('- Test all pages with all 4 combinations');

console.log('\n✅ Implementation test complete!');