(function(){
'use strict';
angular.module('creditCardApp').service('StorageUtil',['$window',function($window){
const SECRET_KEY='credit_card_app_secret_2024';
this.setItem=function(key,value){
try{
const encrypted=CryptoJS.AES.encrypt(value,SECRET_KEY).toString();
$window.sessionStorage.setItem(key,encrypted);
}catch(e){
console.error('Storage set error:',e);
}
};
this.getItem=function(key){
try{
const encrypted=$window.sessionStorage.getItem(key);
if(!encrypted)return null;
const decrypted=CryptoJS.AES.decrypt(encrypted,SECRET_KEY);
return decrypted.toString(CryptoJS.enc.Utf8);
}catch(e){
console.error('Storage get error:',e);
return null;
}
};
this.removeItem=function(key){
$window.sessionStorage.removeItem(key);
};
this.clear=function(){
$window.sessionStorage.clear();
};
}]);
})();