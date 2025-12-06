# Studio Work 3D Website

Site moderno e minimalista para apresentação de portfólio de renderizações 3D e projetos arquitetônicos.

## 📁 Estrutura de Arquivos

```
Studio Work/
├── index.html          # Estrutura HTML principal
├── styles.css          # Estilos CSS com design system premium
├── script.js           # Funcionalidades JavaScript
└── README.md           # Este arquivo
```

## 🎨 Características

-   **Design Minimalista Premium**: Paleta elegante com preto, branco, cinza grafite e detalhes em dourado/cobre
-   **Totalmente Responsivo**: Adaptado para desktop, tablet e mobile
-   **Animações Suaves**: Transições e micro-animações de alto padrão
-   **Portfolio Filtrável**: Sistema de filtros para categorias (Renders Internos, Externos, 360°, Projetos)
-   **Formulário de Contato**: Com validação completa
-   **Performance Otimizada**: Lazy loading de imagens e código otimizado

## 🚀 Como Usar

1. **Abrir o site**: Simplesmente abra o arquivo `index.html` em qualquer navegador moderno

2. **Substituir Imagens**: As imagens de placeholder estão localizadas em:
    ```
    C:/Users/luizh/.gemini/antigravity/brain/59b71a95-f71a-461e-9d1c-856df9e911cd/
    ```
    Substitua-as pelas suas próprias renderizações 3D mantendo os mesmos nomes de arquivo, ou atualize os caminhos no `index.html`

## 📧 Configurar Envio de E-mails

O formulário de contato está pronto, mas precisa de configuração para enviar e-mails reais. Escolha uma das opções:

### Opção 1: FormSubmit (Mais Simples - Recomendado)

1. Abra `script.js`
2. Localize a seção "Contact Form Handling" (linha ~110)
3. Descomente e configure:

```javascript
const response = await fetch('https://formsubmit.co/SEU-EMAIL@exemplo.com', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
    },
    body: JSON.stringify(formData)
});
```

4. Substitua `SEU-EMAIL@exemplo.com` pelo seu e-mail real
5. Remova o código de simulação (linhas marcadas com "For demonstration purposes")

### Opção 2: EmailJS

1. Crie uma conta em [EmailJS](https://www.emailjs.com/)
2. Configure um serviço de e-mail
3. Instale a biblioteca EmailJS
4. Siga a documentação do EmailJS para integração

### Opção 3: Backend Próprio

Se você tem um servidor backend:

```javascript
const response = await fetch('https://seu-servidor.com/api/contact', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify(formData)
});
```

## 🔗 Atualizar Links Sociais

No arquivo `index.html`, procure pela seção Footer (linha ~280) e atualize:

-   **Instagram**: `https://instagram.com/studiowork3d` → seu perfil
-   **E-mail**: `contato@studiowork3d.com` → seu e-mail
-   **WhatsApp**: `https://wa.me/5511999999999` → seu número (formato internacional)

## 🎯 Seções do Site

1. **Hero**: Imagem de destaque com call-to-action
2. **Portfólio**: Grade de projetos com filtros por categoria
3. **Serviços**: Cards apresentando Render, Projeto e Render 360°
4. **Sobre**: Texto institucional sobre o estúdio
5. **Contato**: Formulário profissional de contato
6. **Footer**: Links de navegação e redes sociais

## 🛠️ Personalização

### Cores

Edite as variáveis CSS em `styles.css` (linhas 1-30):

```css
:root {
    --color-black: #0a0a0a;
    --color-gold: #d4af37;
    --color-copper: #b87333;
    /* ... outras cores */
}
```

### Tipografia

As fontes usadas são:

-   **Montserrat**: Títulos e navegação
-   **Inter**: Corpo de texto

Para alterar, modifique o link do Google Fonts no `index.html` e as variáveis em `styles.css`

### Adicionar Mais Projetos ao Portfólio

No `index.html`, adicione novos itens dentro de `<div class="portfolio-grid">`:

```html
<div class="portfolio-item" data-category="CATEGORIA">
    <div class="portfolio-image-wrapper">
        <img src="CAMINHO/DA/IMAGEM.png" alt="Descrição" class="portfolio-image" loading="lazy" />
        <div class="portfolio-overlay">
            <h3 class="portfolio-title">Título do Projeto</h3>
            <p class="portfolio-category">Categoria</p>
        </div>
    </div>
</div>
```

Categorias disponíveis: `interior`, `exterior`, `360`, `project`

## 📱 Responsividade

O site se adapta automaticamente a diferentes tamanhos de tela:

-   **Desktop**: Layout completo com grid de 3 colunas
-   **Tablet**: Grid de 2 colunas
-   **Mobile**: Layout de coluna única com menu hamburguer

## ⚡ Performance

-   Lazy loading automático de imagens
-   CSS otimizado com variáveis
-   JavaScript modular e eficiente
-   Transições suaves com GPU acceleration

## 🌐 Navegadores Suportados

-   Chrome/Edge (versões recentes)
-   Firefox (versões recentes)
-   Safari (versões recentes)
-   Opera (versões recentes)

## 📄 Licença

Este código foi criado especificamente para Studio Work 3D.

---

**Desenvolvido com atenção aos detalhes para transmitir sofisticação e elegância premium.**
