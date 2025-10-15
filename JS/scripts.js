const container = document.querySelector('.container')
const qrCodeBtn = document.querySelector('#qr-form button')

const qrCodeInput = document.querySelector('#qr-form input')

const qrCodeImg = document.querySelector('#qr-code img')

// Eventos

//Gerar Qr code
function generateQrCode(){
    
    const qrCodeInputValue = qrCodeInput.value;

    if(!qrCodeInputValue) return;

    qrCodeBtn.innerText = "Gerando QR Code...";

    qrCodeImg.src= `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${qrCodeInputValue}`; //API

    qrCodeImg.addEventListener('load', ()=>{
        container.classList.add('active'); //vai fzr esperar a img carregar e depois mudar a classe p active
        qrCodeBtn.innerText = "QR Code Criado!";
    })
}

qrCodeBtn.addEventListener('click', ()=>{
    generateQrCode();
});

qrCodeInput.addEventListener('keydown', (e)=>{
    if(e.code === 'Enter'){ //possibilita utilizar o enter p gerar o QR Code
        generateQrCode();
    }
});

//Limpar área do QR Code
qrCodeInput.addEventListener('keyup', ()=>{
    if(!qrCodeInput.value){ //quando apagar o input, ele voltar ao normal
        container.classList.remove('active'); //remove a classe active
        qrCodeBtn.innerText = "Gerar QR Code";
    }
})