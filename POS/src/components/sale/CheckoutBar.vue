<template>
	<div class="fixed bottom-0 inset-x-0 bg-white dark:bg-gray-900 border-t-2 border-gray-200 dark:border-gray-700 shadow-2xl z-50 safe-area-bottom">
		<div class="max-w-screen-2xl mx-auto p-4">
			<div class="flex items-center gap-3">
				<!-- Quick Payment Methods -->
				<div class="hidden md:flex gap-2">
					<!-- Cash Button -->
					<button
						@click="$emit('quick-payment', 'cash')"
						:disabled="!canCheckout"
						class="btn-payment flex-col gap-1 p-3 min-w-[72px]"
						:title="__('Cash Payment')"
					>
						<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"/>
						</svg>
						<span class="text-xs font-semibold">{{ __('Cash') }}</span>
					</button>

					<!-- Card Button -->
					<button
						@click="$emit('quick-payment', 'card')"
						:disabled="!canCheckout"
						class="btn-payment flex-col gap-1 p-3 min-w-[72px]"
						:title="__('Card Payment')"
					>
						<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/>
						</svg>
						<span class="text-xs font-semibold">{{ __('Card') }}</span>
					</button>
				</div>

				<!-- Main Checkout Button -->
				<button
					@click="$emit('checkout')"
					:disabled="!canCheckout"
					class="btn-checkout flex-1 flex items-center justify-between px-6 py-4 min-h-[64px]"
				>
					<div class="flex items-center gap-3">
						<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
						</svg>
						<span class="text-xl font-bold">{{ __('Pay Now') }}</span>
					</div>
					<div class="text-right">
						<div class="text-2xl font-bold">{{ formatCurrency(grandTotal) }}</div>
						<div class="text-sm opacity-90">{{ currency }}</div>
					</div>
				</button>

				<!-- Save Draft Button -->
				<button
					@click="$emit('save-draft')"
					:disabled="!canSaveDraft"
					class="btn-secondary flex-col gap-1 p-3 min-w-[72px]"
					:title="__('Save Draft')"
				>
					<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"/>
					</svg>
					<span class="text-xs font-semibold">{{ __('Save') }}</span>
				</button>
			</div>

			<!-- Additional Actions (Mobile) -->
			<div v-if="showMobileActions" class="flex gap-2 mt-3 md:hidden">
				<button
					@click="$emit('quick-payment', 'cash')"
					:disabled="!canCheckout"
					class="btn-secondary flex-1 h-12"
				>
					{{ __('Cash') }}
				</button>
				<button
					@click="$emit('quick-payment', 'card')"
					:disabled="!canCheckout"
					class="btn-secondary flex-1 h-12"
				>
					{{ __('Card') }}
				</button>
			</div>
		</div>
	</div>
</template>

<script setup>
import { computed } from 'vue'
import { formatCurrency as formatCurrencyUtil } from "@/utils/currency"

const props = defineProps({
	grandTotal: {
		type: Number,
		default: 0,
	},
	itemCount: {
		type: Number,
		default: 0,
	},
	currency: {
		type: String,
		default: "SAR",
	},
	showMobileActions: {
		type: Boolean,
		default: true,
	},
})

defineEmits(['checkout', 'quick-payment', 'save-draft'])

const canCheckout = computed(() => props.itemCount > 0 && props.grandTotal > 0)
const canSaveDraft = computed(() => props.itemCount > 0)

const formatCurrency = (amount) => {
	return formatCurrencyUtil(amount, props.currency)
}
</script>

<style scoped>
/* Main Checkout Button */
.btn-checkout {
	background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
	color: white;
	border-radius: 1rem;
	font-weight: bold;
	transition: all 0.2s;
	box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
	touch-action: manipulation;
	user-select: none;
	-webkit-tap-highlight-color: transparent;
}

.btn-checkout:hover:not(:disabled) {
	background: linear-gradient(135deg, #1d4ed8 0%, #1e40af 100%);
	box-shadow: 0 6px 16px rgba(37, 99, 235, 0.4);
	transform: translateY(-1px);
}

.btn-checkout:active:not(:disabled) {
	transform: scale(0.98);
}

.btn-checkout:disabled {
	opacity: 0.5;
	cursor: not-allowed;
	box-shadow: none;
}

/* Payment Method Buttons */
.btn-payment {
	display: flex;
	align-items: center;
	justify-content: center;
	background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%);
	border: 2px solid #d1d5db;
	border-radius: 0.75rem;
	min-height: 64px;
	transition: all 0.2s;
	touch-action: manipulation;
	user-select: none;
	-webkit-tap-highlight-color: transparent;
}

[data-theme="dark"] .btn-payment {
	background: linear-gradient(135deg, #374151 0%, #1f2937 100%);
	border-color: #4b5563;
}

.btn-payment:hover:not(:disabled) {
	background: linear-gradient(135deg, #e5e7eb 0%, #d1d5db 100%);
	border-color: #9ca3af;
	transform: translateY(-1px);
}

[data-theme="dark"] .btn-payment:hover:not(:disabled) {
	background: linear-gradient(135deg, #4b5563 0%, #374151 100%);
}

.btn-payment:active:not(:disabled) {
	transform: scale(0.97);
}

.btn-payment:disabled {
	opacity: 0.5;
	cursor: not-allowed;
}

/* Secondary Buttons */
.btn-secondary {
	display: flex;
	align-items: center;
	justify-content: center;
	background: #f3f4f6;
	border: 2px solid #d1d5db;
	border-radius: 0.75rem;
	min-height: 64px;
	transition: all 0.2s;
	touch-action: manipulation;
	user-select: none;
	-webkit-tap-highlight-color: transparent;
}

[data-theme="dark"] .btn-secondary {
	background: #374151;
	border-color: #4b5563;
}

.btn-secondary:hover:not(:disabled) {
	background: #e5e7eb;
	border-color: #9ca3af;
}

[data-theme="dark"] .btn-secondary:hover:not(:disabled) {
	background: #4b5563;
}

.btn-secondary:disabled {
	opacity: 0.5;
	cursor: not-allowed;
}

/* Safe area for mobile devices */
.safe-area-bottom {
	padding-bottom: env(safe-area-inset-bottom);
}
</style>

