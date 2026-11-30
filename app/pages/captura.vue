<script setup lang="ts">
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Loader2,
} from 'lucide-vue-next';

interface FormField {
  id: string;
  label: string;
  type:
    | 'short_text'
    | 'long_text'
    | 'email'
    | 'phone'
    | 'number'
    | 'date'
    | 'single'
    | 'multiple'
    | 'dropdown'
    | 'rating'
    | 'consent';
  required?: boolean;
  placeholder?: string;
  helpText?: string;
  options?: string[];
}

interface FormDefinition {
  title: string;
  description: string;
  fields: FormField[];
  acceptingResponses: boolean;
  successMessage: string;
}

const FORM_ID = 'nyjWUrntrrQOQogyAez0';
const PUBLIC_URL = `https://api.apptime.ai/v2/forms/${FORM_ID}/public`;
const SUBMIT_URL = `https://api.apptime.ai/v2/forms/${FORM_ID}/submit`;
const REDIRECT_URL = 'https://apptime.ai/?utm_source=andre';

const defaultForm: FormDefinition = {
  title: 'Plataforma de IA para sua esteira de produtos',
  description:
    'Criamos soluções para agências e criadores de conteúdo venderem suas próprias IAs, com sua marca e otimizadas para o seu negócio.',
  acceptingResponses: true,
  successMessage: 'Dados recebidos com sucesso! Redirecionando para a Apptime…',
  fields: [
    {
      id: 'nome',
      label: 'Qual o seu nome?',
      type: 'short_text',
      required: true,
      placeholder: 'Seu nome completo',
    },
    {
      id: 'email',
      label: 'Qual o seu e-mail?',
      type: 'email',
      required: true,
      placeholder: 'voce@suaempresa.com.br',
    },
    {
      id: 'solucoes_ia',
      label: 'Quais soluções de IA você busca?',
      type: 'multiple',
      required: true,
      options: [
        'IA que cria meus sites, posts e materiais.',
        'Quero ter minha própria plataforma de IA para vender.',
        'Quero uma IA que vende produtos de entrada e qualifica para upsells.',
        'Outras soluções de IA.',
      ],
    },
    {
      id: 'renda_mensal',
      label: 'Qual a renda mensal da sua empresa ou projeto?',
      type: 'single',
      required: true,
      options: [
        'Ainda não faturo.',
        'Até R$ 5 mil.',
        'Até R$ 10 mil.',
        'Até R$ 25 mil.',
        'Mais de R$ 50 mil.',
      ],
    },
    {
      id: 'investiu_digital',
      label: 'Você já investiu no digital antes?',
      type: 'single',
      required: true,
      options: ['Sim.', 'Não.'],
    },
    {
      id: 'contato_whatsapp',
      label: 'Gostaria de receber o nosso contato por WhatsApp?',
      type: 'single',
      required: true,
      options: ['Sim.', 'Não.'],
    },
    {
      id: 'whatsapp',
      label: 'Seu WhatsApp com DDD (se respondeu "Sim" acima)',
      type: 'phone',
      required: false,
      placeholder: '(11) 99999-9999',
    },
  ],
};

useHead({
  title: 'Plataforma de IA para sua esteira de produtos · André',
  meta: [
    {
      name: 'description',
      content: defaultForm.description,
    },
  ],
});

const formDef = ref<FormDefinition>(defaultForm);
const answers = reactive<Record<string, string | string[]>>({
  nome: '',
  email: '',
  solucoes_ia: [],
  renda_mensal: '',
  investiu_digital: '',
  contato_whatsapp: '',
  whatsapp: '',
});
const fieldErrors = reactive<Record<string, string>>({});
const submitError = ref('');
const isSubmitting = ref(false);
const isSubmitted = ref(false);
const confirmationMessage = ref(defaultForm.successMessage);

let redirectTimer: ReturnType<typeof setTimeout> | null = null;

function syncAnswersShape(fields: FormField[]) {
  for (const field of fields) {
    if (field.type === 'multiple') {
      if (!Array.isArray(answers[field.id])) {
        answers[field.id] = [];
      }
    } else if (typeof answers[field.id] !== 'string') {
      answers[field.id] = '';
    }
  }
}

onMounted(async () => {
  try {
    const res = await fetch(PUBLIC_URL);
    if (!res.ok) return;
    const data = await res.json();
    const payload = data?.form ?? data;
    if (payload && Array.isArray(payload.fields) && payload.fields.length > 0) {
      formDef.value = {
        title: payload.title || defaultForm.title,
        description: payload.description ?? defaultForm.description,
        fields: payload.fields,
        acceptingResponses:
          payload.settings?.acceptingResponses ??
          payload.acceptingResponses ??
          true,
        successMessage:
          payload.settings?.successMessage ||
          payload.successMessage ||
          defaultForm.successMessage,
      };
      syncAnswersShape(payload.fields);
    }
  } catch {
    // Fallback to initial schema when offline or blocked
  }
});

onBeforeUnmount(() => {
  if (redirectTimer) clearTimeout(redirectTimer);
});

const wantsWhatsapp = computed(() => answers.contato_whatsapp === 'Sim.');

function clearError(fieldId: string) {
  if (fieldErrors[fieldId]) {
    delete fieldErrors[fieldId];
  }
  if (submitError.value) {
    submitError.value = '';
  }
}

function toggleMultipleOption(fieldId: string, option: string) {
  const current = Array.isArray(answers[fieldId])
    ? [...(answers[fieldId] as string[])]
    : [];
  const idx = current.indexOf(option);
  if (idx >= 0) {
    current.splice(idx, 1);
  } else {
    current.push(option);
  }
  answers[fieldId] = current;
  clearError(fieldId);
}

function isOptionChecked(fieldId: string, option: string) {
  const val = answers[fieldId];
  return Array.isArray(val) ? val.includes(option) : val === option;
}

function formatWhatsappInput(event: Event, fieldId: string) {
  const input = event.target as HTMLInputElement;
  const digits = input.value.replace(/\D/g, '').slice(0, 11);
  let formatted = digits;
  if (digits.length > 2) {
    const ddd = digits.slice(0, 2);
    const rest = digits.slice(2);
    if (rest.length <= 4) {
      formatted = `(${ddd}) ${rest}`;
    } else if (rest.length <= 8) {
      formatted = `(${ddd}) ${rest.slice(0, 4)}-${rest.slice(4)}`;
    } else {
      formatted = `(${ddd}) ${rest.slice(0, 5)}-${rest.slice(5)}`;
    }
  }
  answers[fieldId] = formatted;
  clearError(fieldId);
}

function validate(): boolean {
  for (const key of Object.keys(fieldErrors)) {
    delete fieldErrors[key];
  }

  let valid = true;
  for (const field of formDef.value.fields) {
    const val = answers[field.id];
    const isRequired =
      Boolean(field.required) ||
      (field.id === 'whatsapp' && wantsWhatsapp.value);

    if (field.type === 'multiple') {
      if (isRequired && (!Array.isArray(val) || val.length === 0)) {
        fieldErrors[field.id] = 'Selecione pelo menos uma opção.';
        valid = false;
      }
      continue;
    }

    const strVal = typeof val === 'string' ? val.trim() : '';
    if (isRequired && !strVal) {
      fieldErrors[field.id] =
        field.id === 'whatsapp'
          ? 'Informe seu WhatsApp com DDD para receber nosso contato.'
          : 'Este campo é obrigatório.';
      valid = false;
      continue;
    }

    if (field.type === 'email' && strVal) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(strVal)) {
        fieldErrors[field.id] = 'Informe um endereço de e-mail válido.';
        valid = false;
      }
    }

    if (field.id === 'whatsapp' && strVal) {
      const digits = strVal.replace(/\D/g, '');
      if (digits.length < 10) {
        fieldErrors[field.id] =
          'Informe o número completo com DDD (ex: (11) 99999-9999).';
        valid = false;
      }
    }
  }

  return valid;
}

async function handleSubmit() {
  submitError.value = '';
  if (!validate()) {
    const firstInvalidId = Object.keys(fieldErrors)[0];
    if (firstInvalidId) {
      const el = document.getElementById(`field-${firstInvalidId}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    return;
  }

  isSubmitting.value = true;
  try {
    const payloadAnswers: Record<string, unknown> = {};
    for (const field of formDef.value.fields) {
      const val = answers[field.id];
      if (field.type === 'multiple') {
        if (Array.isArray(val) && val.length > 0) {
          payloadAnswers[field.id] = val;
        }
      } else if (typeof val === 'string' && val.trim()) {
        payloadAnswers[field.id] = val.trim();
      }
    }

    const res = await fetch(SUBMIT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        answers: payloadAnswers,
        metadata: {
          source: 'andre-personal-site',
          page: '/captura',
        },
      }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      submitError.value =
        data?.message ||
        data?.error ||
        'Não foi possível enviar suas respostas agora. Tente novamente em instantes.';
      return;
    }

    confirmationMessage.value =
      data?.message ||
      formDef.value.successMessage ||
      defaultForm.successMessage;
    isSubmitted.value = true;

    redirectTimer = setTimeout(() => {
      window.location.href = REDIRECT_URL;
    }, 1800);
  } catch {
    submitError.value =
      'Erro de conexão ao enviar suas respostas. Verifique sua internet e tente novamente.';
  } finally {
    isSubmitting.value = false;
  }
}
</script>

<template>
  <main class="capture-page">
    <div class="ambient" aria-hidden="true"></div>
    <SpaceSky />

    <div class="capture-shell">
      <header class="capture-nav">
        <NuxtLink class="back-link" to="/">
          <ArrowLeft :size="15" :stroke-width="1.8" />
          <span>André</span>
        </NuxtLink>
        <span class="nav-kicker">APPTIME · DIAGNÓSTICO</span>
      </header>

      <section class="capture-hero" aria-labelledby="capture-title">
        <h1 id="capture-title">
          Plataforma de IA para<br /><em>sua esteira de produtos</em>
        </h1>
        <p class="capture-subtitle">
          {{ formDef.description }}
        </p>
      </section>

      <section
        v-if="isSubmitted"
        class="status-card"
        role="status"
        aria-live="polite"
      >
        <div class="status-icon" aria-hidden="true">
          <Check :size="22" :stroke-width="2.2" />
        </div>
        <h2>{{ confirmationMessage }}</h2>
        <p class="status-note">
          Caso o redirecionamento automático não aconteça em instantes, acesse
          diretamente abaixo.
        </p>
        <div class="status-actions">
          <a class="submit-btn" :href="REDIRECT_URL">
            <span>Ir para a Apptime</span>
            <ArrowUpRight :size="18" :stroke-width="1.9" />
          </a>
          <NuxtLink class="secondary-link" to="/"
            >Voltar para o site de André</NuxtLink
          >
        </div>
      </section>

      <section v-else-if="!formDef.acceptingResponses" class="status-card">
        <h2>Formulário pausado no momento</h2>
        <p class="status-note">
          Este formulário não está aceitando novas respostas agora.
        </p>
        <div class="status-actions">
          <NuxtLink class="secondary-link" to="/"
            >Voltar para o início</NuxtLink
          >
        </div>
      </section>

      <form
        v-else
        class="capture-form"
        novalidate
        @submit.prevent="handleSubmit"
      >
        <div
          v-for="(field, index) in formDef.fields"
          :id="`field-${field.id}`"
          :key="field.id"
          class="question-block"
          :class="{
            'question-invalid': Boolean(fieldErrors[field.id]),
            'question-muted':
              field.id === 'whatsapp' && answers.contato_whatsapp === 'Não.',
          }"
        >
          <div class="question-header">
            <span class="question-index">{{
              String(index + 1).padStart(2, '0')
            }}</span>
            <div class="question-title-wrap">
              <label
                v-if="field.type !== 'single' && field.type !== 'multiple'"
                class="question-label"
                :for="`input-${field.id}`"
              >
                {{ field.label }}
                <span
                  v-if="
                    field.required || (field.id === 'whatsapp' && wantsWhatsapp)
                  "
                  class="required-mark"
                  aria-label="Obrigatório"
                  >*</span
                >
              </label>
              <p v-else class="question-label">
                {{ field.label }}
                <span
                  v-if="field.required"
                  class="required-mark"
                  aria-label="Obrigatório"
                  >*</span
                >
              </p>
              <p v-if="field.type === 'multiple'" class="question-hint">
                Você pode marcar uma ou mais opções.
              </p>
            </div>
          </div>

          <div
            v-if="field.type === 'short_text' || field.type === 'email'"
            class="input-wrap"
          >
            <input
              :id="`input-${field.id}`"
              v-model="answers[field.id]"
              class="text-input"
              :type="field.type === 'email' ? 'email' : 'text'"
              :placeholder="
                field.placeholder ||
                (field.id === 'nome' ? 'Seu nome' : 'seu@email.com')
              "
              :autocomplete="
                field.type === 'email'
                  ? 'email'
                  : field.id === 'nome'
                    ? 'name'
                    : 'off'
              "
              @input="clearError(field.id)"
            />
          </div>

          <div v-else-if="field.type === 'phone'" class="input-wrap">
            <input
              :id="`input-${field.id}`"
              :value="answers[field.id]"
              class="text-input"
              type="tel"
              inputmode="tel"
              autocomplete="tel"
              :placeholder="field.placeholder || '(11) 99999-9999'"
              @input="formatWhatsappInput($event, field.id)"
            />
          </div>

          <div
            v-else-if="field.type === 'multiple'"
            class="options-grid"
            role="group"
            :aria-label="field.label"
          >
            <button
              v-for="option in field.options"
              :key="option"
              type="button"
              class="option-card"
              :class="{ 'option-selected': isOptionChecked(field.id, option) }"
              :aria-pressed="isOptionChecked(field.id, option)"
              @click="toggleMultipleOption(field.id, option)"
            >
              <span class="option-indicator option-checkbox" aria-hidden="true">
                <Check
                  v-if="isOptionChecked(field.id, option)"
                  :size="13"
                  :stroke-width="2.6"
                />
              </span>
              <span class="option-text">{{ option }}</span>
            </button>
          </div>

          <div
            v-else-if="field.type === 'single'"
            class="options-grid"
            role="radiogroup"
            :aria-label="field.label"
          >
            <label
              v-for="option in field.options"
              :key="option"
              class="option-card"
              :class="{ 'option-selected': answers[field.id] === option }"
            >
              <input
                v-model="answers[field.id]"
                class="sr-only"
                type="radio"
                :name="field.id"
                :value="option"
                @change="clearError(field.id)"
              />
              <span class="option-indicator option-radio" aria-hidden="true">
                <span
                  v-if="answers[field.id] === option"
                  class="option-radio-dot"
                ></span>
              </span>
              <span class="option-text">{{ option }}</span>
            </label>
          </div>

          <p v-if="fieldErrors[field.id]" class="field-error" role="alert">
            {{ fieldErrors[field.id] }}
          </p>
        </div>

        <p v-if="submitError" class="submit-error" role="alert">
          {{ submitError }}
        </p>

        <div class="submit-row">
          <button class="submit-btn" type="submit" :disabled="isSubmitting">
            <span>{{
              isSubmitting
                ? 'Enviando respostas…'
                : 'Enviar e continuar para a Apptime'
            }}</span>
            <Loader2
              v-if="isSubmitting"
              class="spin"
              :size="18"
              :stroke-width="2"
            />
            <ArrowRight v-else :size="18" :stroke-width="2" />
          </button>
          <p class="privacy-note">
            Suas respostas são confidenciais e usadas apenas para direcionar seu
            atendimento.
          </p>
        </div>
      </form>

      <footer class="capture-footer">
        <span class="motto">✳ &nbsp; AD MAIOREM DEI GLORIAM</span>
      </footer>
    </div>
  </main>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&display=swap');

.capture-page {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  isolation: isolate;
  background: #070b10;
  color: #f3f0e9;
  font-family: 'DM Sans', sans-serif;
  box-sizing: border-box;
}

.capture-page *,
.capture-page *::before,
.capture-page *::after {
  box-sizing: border-box;
}

.capture-page a {
  color: inherit;
}

.ambient {
  position: absolute;
  z-index: -1;
  inset: 0 0 auto;
  height: 760px;
  background:
    linear-gradient(
      180deg,
      rgba(5, 9, 14, 0.4) 0%,
      rgba(5, 9, 14, 0.68) 52%,
      #070b10 100%
    ),
    url('/images/night-lake.png') center 35% / cover no-repeat;
  opacity: 0.68;
}

.capture-shell {
  width: min(100% - 48px, 760px);
  margin: 0 auto;
  padding: 36px 0 56px;
}

.capture-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 24px;
  border-bottom: 1px solid rgba(221, 213, 193, 0.14);
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #d9b46d;
  font-size: 13px;
  font-weight: 500;
  text-decoration: none;
  transition:
    color 0.2s,
    transform 0.2s;
}

.back-link:hover {
  color: #f3f0e9;
  transform: translateX(-2px);
}

.nav-kicker,
.motto,
.question-index {
  font-family: 'DM Mono', monospace;
  letter-spacing: 0.14em;
}

.nav-kicker {
  color: #9e9b93;
  font-size: 11px;
}

.capture-hero {
  padding: 44px 0 36px;
}

.capture-hero h1 {
  margin: 0 0 14px;
  font:
    500 clamp(34px, 4.6vw, 52px)/1.12 'Playfair Display',
    Georgia,
    serif;
  letter-spacing: -0.035em;
  color: #f3f0e9;
}

.capture-hero h1 em {
  color: #d8b873;
  font-weight: 500;
}

.capture-subtitle {
  max-width: 640px;
  margin: 0;
  color: #b2b1ad;
  font-size: 16px;
  line-height: 1.6;
}

.capture-form {
  display: grid;
  gap: 20px;
}

.question-block {
  padding: 24px 26px;
  border: 1px solid rgba(221, 213, 193, 0.16);
  border-radius: 16px;
  background: linear-gradient(
    155deg,
    rgba(14, 21, 30, 0.86),
    rgba(9, 14, 20, 0.92)
  );
  transition:
    border-color 0.2s,
    opacity 0.2s;
}

.question-block:focus-within {
  border-color: rgba(217, 180, 109, 0.55);
}

.question-block.question-invalid {
  border-color: rgba(248, 113, 113, 0.65);
}

.question-block.question-muted {
  opacity: 0.56;
}

.question-header {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  margin-bottom: 16px;
}

.question-index {
  flex: 0 0 auto;
  padding-top: 4px;
  color: #c3a15f;
  font-size: 11px;
}

.question-title-wrap {
  min-width: 0;
}

.question-label {
  display: block;
  margin: 0;
  color: #f3f0e9;
  font-size: 16px;
  font-weight: 500;
  line-height: 1.45;
  cursor: pointer;
}

.required-mark {
  margin-left: 4px;
  color: #d9b46d;
}

.question-hint {
  margin: 4px 0 0;
  color: #8f9294;
  font-size: 12px;
}

.input-wrap {
  padding-left: 28px;
}

.text-input {
  width: 100%;
  padding: 13px 15px;
  border: 1px solid rgba(221, 213, 193, 0.2);
  border-radius: 10px;
  background: rgba(7, 11, 16, 0.8);
  color: #f3f0e9;
  font:
    400 15px/1.4 'DM Sans',
    sans-serif;
  transition:
    border-color 0.2s,
    background 0.2s;
}

.text-input::placeholder {
  color: #696d73;
}

.text-input:focus {
  outline: none;
  border-color: #d9b46d;
  background: rgba(10, 16, 23, 0.95);
}

.options-grid {
  display: grid;
  gap: 10px;
  padding-left: 28px;
}

.option-card {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 13px 15px;
  border: 1px solid rgba(221, 213, 193, 0.16);
  border-radius: 11px;
  background: rgba(7, 11, 16, 0.62);
  color: #dedad0;
  font:
    400 14px/1.45 'DM Sans',
    sans-serif;
  text-align: left;
  cursor: pointer;
  transition:
    border-color 0.18s,
    background 0.18s,
    transform 0.18s;
}

.option-card:hover {
  border-color: rgba(217, 180, 109, 0.48);
  background: rgba(217, 180, 109, 0.07);
}

.option-card:has(input:focus-visible) {
  outline: 2px solid #e0bd75;
  outline-offset: 3px;
}

.option-card.option-selected {
  border-color: #d9b46d;
  background: rgba(217, 180, 109, 0.14);
  color: #f8f5ed;
}

.option-indicator {
  width: 19px;
  height: 19px;
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  border: 1px solid rgba(221, 213, 193, 0.35);
  background: rgba(7, 11, 16, 0.9);
  color: #17140f;
}

.option-checkbox {
  border-radius: 5px;
}

.option-radio {
  border-radius: 50%;
}

.option-card.option-selected .option-checkbox {
  border-color: #d9b46d;
  background: #d9b46d;
}

.option-card.option-selected .option-radio {
  border-color: #d9b46d;
}

.option-radio-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #d9b46d;
}

.option-text {
  min-width: 0;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.field-error {
  margin: 10px 0 0 28px;
  color: #fca5a5;
  font-size: 13px;
}

.submit-error {
  margin: 0;
  padding: 13px 16px;
  border: 1px solid rgba(248, 113, 113, 0.45);
  border-radius: 12px;
  background: rgba(127, 29, 29, 0.24);
  color: #fecaca;
  font-size: 14px;
}

.submit-row {
  display: grid;
  gap: 12px;
  margin-top: 8px;
}

.submit-btn {
  width: 100%;
  min-height: 54px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 14px 22px;
  border: 1px solid #e0bd75;
  border-radius: 12px;
  background: #d9b46d;
  color: #17140f;
  font:
    600 15px/1.2 'DM Sans',
    sans-serif;
  text-decoration: none;
  cursor: pointer;
  transition:
    transform 0.18s,
    background 0.18s,
    opacity 0.18s;
}

.submit-btn:hover:not(:disabled) {
  background: #e5c37f;
  transform: translateY(-1px);
}

.submit-btn:disabled {
  opacity: 0.7;
  cursor: wait;
}

.privacy-note {
  margin: 0;
  color: #848688;
  font-size: 12px;
  text-align: center;
}

.status-card {
  padding: 40px 28px;
  border: 1px solid rgba(217, 180, 109, 0.38);
  border-radius: 18px;
  background: linear-gradient(
    145deg,
    rgba(217, 180, 109, 0.1),
    rgba(10, 16, 23, 0.94)
  );
  text-align: center;
}

.status-icon {
  width: 48px;
  height: 48px;
  margin: 0 auto 18px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: #d9b46d;
  color: #17140f;
}

.status-card h2 {
  margin: 0 0 10px;
  font:
    500 clamp(24px, 3.2vw, 30px)/1.25 'Playfair Display',
    Georgia,
    serif;
  color: #f3f0e9;
}

.status-note {
  max-width: 480px;
  margin: 0 auto 24px;
  color: #a9aaa7;
  font-size: 14px;
  line-height: 1.55;
}

.status-actions {
  display: grid;
  gap: 14px;
  max-width: 340px;
  margin: 0 auto;
}

.secondary-link {
  color: #b2b1ad;
  font-size: 13px;
  text-decoration: underline;
  text-underline-offset: 4px;
}

.secondary-link:hover {
  color: #d9b46d;
}

.capture-footer {
  margin-top: 48px;
  padding-top: 24px;
  border-top: 1px solid rgba(221, 213, 193, 0.12);
  text-align: center;
}

.motto {
  color: #bd9d5d;
  font-size: 11px;
}

.spin {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

a:focus-visible,
button:focus-visible,
input:focus-visible {
  outline: 2px solid #e0bd75;
  outline-offset: 3px;
}

@media (max-width: 640px) {
  .capture-shell {
    width: min(100% - 32px, 520px);
    padding: 24px 0 42px;
  }

  .capture-hero {
    padding: 32px 0 26px;
  }

  .capture-subtitle {
    font-size: 14px;
  }

  .question-block {
    padding: 18px 16px;
    border-radius: 14px;
  }

  .question-header {
    gap: 10px;
    margin-bottom: 13px;
  }

  .question-label {
    font-size: 15px;
  }

  .input-wrap,
  .options-grid,
  .field-error {
    padding-left: 0;
    margin-left: 0;
  }
}

.capture-hero,
.capture-form {
  animation: capture-rise 0.8s cubic-bezier(0.2, 0.7, 0.2, 1) both;
}

.capture-form {
  animation-delay: 0.16s;
}

@keyframes capture-rise {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    transition-duration: 0.01ms !important;
    animation: none !important;
  }
}
</style>
