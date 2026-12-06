import type { TestInfo } from '@playwright/test';

/** True for the 390 px projects (Chromium and WebKit): layout below the 768 px breakpoint. */
export const isMobile = (testInfo: TestInfo): boolean => (testInfo.project.use.viewport?.width ?? 1440) < 768;

/** Screenshot folder of the current project, e.g. test-results/screens/webkit-390 */
export const screensDir = (testInfo: TestInfo): string => `test-results/screens/${testInfo.project.name}`;

