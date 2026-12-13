(function(){
'use strict';
angular.module('creditCardApp').service('EncryptionService',[function(){
const SECRET_KEY='credit_card_secret_key_2024';
this.encryptCardData=function(cardData){
if(typeof CryptoJS==='undefined'){
return cardData;
}
const encrypted=CryptoJS.AES.encrypt(JSON.stringify(cardData),SECRET_KEY).toString();
return encrypted;
};
this.decryptCardData=function(cards){
if(typeof CryptoJS==='undefined'){
return cards;
}
return cards.map(function(card){
if(card.cardNumber&&card.cardNumber.indexOf('****')!==-1){
return card;
}
try{
const decrypted=CryptoJS.AES.decrypt(card.cardNumber,SECRET_KEY);
card.cardNumber=decrypted.toString(CryptoJS.enc.Utf8)||card.cardNumber;
}catch(e){
console.error('Decryption error:',e);
}
return card;
});
};
}]);
})();