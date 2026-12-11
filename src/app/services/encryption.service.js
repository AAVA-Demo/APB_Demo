(function(){
'use strict';
angular.module('creditCardApp').service('EncryptionService',[function(){
var secretKey='CreditCardSecretKey2024';
this.encrypt=function(text){
if(!text)return'';
return CryptoJS.AES.encrypt(text,secretKey).toString();
};
this.decrypt=function(ciphertext){
if(!ciphertext)return'';
var bytes=CryptoJS.AES.decrypt(ciphertext,secretKey);
return bytes.toString(CryptoJS.enc.Utf8);
};
}]);
})();