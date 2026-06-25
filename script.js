document.addEventListener('DOMContentLoaded', () => {
    // 1. Dynamic Year in Footer
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // Fallback para a foto de perfil caso o GitHub esteja indisponível
    const profileImg = document.getElementById('profile-img');
    if (profileImg) {
        profileImg.addEventListener('error', () => {
            profileImg.src = 'avatar-placeholder.svg';
        });
    }

    // 2. Share Button functionality
    const shareBtn = document.getElementById('share-btn');
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-message');

    function showToast(message) {
        toastMsg.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    if (shareBtn) {
        shareBtn.addEventListener('click', async () => {
            // Se for aberto localmente, define uma URL mockada bonita para compartilhar,
            // senão usa a URL real da página
            const shareUrl = window.location.href.startsWith('file:') 
                ? 'https://github.com/BrenoCelestino' 
                : window.location.href;

            const shareData = {
                title: 'Breno Celestino | Links',
                text: 'Confira minhas redes sociais e portfólio!',
                url: shareUrl
            };

            if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
                try {
                    await navigator.share(shareData);
                } catch (err) {
                    // Ignora erro se o usuário cancelou o compartilhamento nativo
                    if (err.name !== 'AbortError') {
                        copyToClipboard(shareUrl);
                    }
                }
            } else {
                copyToClipboard(shareUrl);
            }
        });
    }

    function copyToClipboard(text) {
        navigator.clipboard.writeText(text)
            .then(() => {
                showToast('Link de perfil copiado!');
            })
            .catch(() => {
                // Fallback mais antigo de cópia se clipboard falhar
                const textArea = document.createElement('textarea');
                textArea.value = text;
                document.body.appendChild(textArea);
                textArea.select();
                try {
                    document.execCommand('copy');
                    showToast('Link de perfil copiado!');
                } catch (err) {
                    showToast('Erro ao copiar link.');
                }
                document.body.removeChild(textArea);
            });
    }

    // 3. QR Code Modal and Generator
    const qrBtn = document.getElementById('qr-btn');
    const qrModal = document.getElementById('qr-modal');
    const closeModal = document.querySelector('.close-modal');
    const qrcodeContainer = document.getElementById('qrcode');
    const qrFallbackLink = document.querySelector('.qr-fallback-link');

    if (qrBtn && qrModal && closeModal) {
        qrBtn.addEventListener('click', () => {
            // Obter URL atual ou usar fallback se for local
            const pageUrl = window.location.href.startsWith('file:') 
                ? 'https://github.com/BrenoCelestino' 
                : window.location.href;

            // Limpa o container anterior se houver
            qrcodeContainer.innerHTML = '';
            
            // Cria imagem de QR Code usando API pública gratuita de alta velocidade
            const qrSize = 180;
            const qrImg = document.createElement('img');
            // Usamos cor de QR code personalizada combinando com o tema escuro
            qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=${qrSize}x${qrSize}&margin=10&data=${encodeURIComponent(pageUrl)}`;
            qrImg.alt = 'QR Code de Breno Celestino';
            qrImg.loading = 'lazy';
            
            qrcodeContainer.appendChild(qrImg);
            
            if (qrFallbackLink) {
                qrFallbackLink.textContent = pageUrl;
            }

            // Exibir modal com animação
            qrModal.classList.add('active');
        });

        // Fechar modal ao clicar no 'x'
        closeModal.addEventListener('click', () => {
            qrModal.classList.remove('active');
        });

        // Fechar modal ao clicar fora da caixa
        window.addEventListener('click', (e) => {
            if (e.target === qrModal) {
                qrModal.classList.remove('active');
            }
        });
        
        // Fechar com a tecla ESC
        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && qrModal.classList.contains('active')) {
                qrModal.classList.remove('active');
            }
        });
    }
});
