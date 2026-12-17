import { isAbsentOn } from './absence';
import type { Physician, Slot } from './types';
import { isSlotBlockedByWeekdays } from './weekdays';

export function isAvailable(physician: Physician, slot: Slot): boolean {
	if (isSlotBlockedByWeekdays(physician, slot)) return false;
	return !slot.dates.some((date) => isAbsentOn(physician, date));
}
