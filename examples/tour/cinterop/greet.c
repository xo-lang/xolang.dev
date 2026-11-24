#include "greet.h"

int64_t greet_add(int64_t a, int64_t b) { return a + b; }

int64_t greet_vowels(const char *s, int64_t n) {
	int64_t k = 0;
	for (int64_t i = 0; i < n; i++) {
		char c = s[i];
		k += c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u';
	}
	return k;
}

const char *greet_version(void) { return "greet 1.0"; }
