(function(){
'use strict';
angular.module('creditCardApp').service('EncryptionService',[function(){
this.maskCardNumber=function(cardNumber){
if(!cardNumber||cardNumber.length<4)return '****';
var lastFour=cardNumber.slice(-4);
return '**** **** **** '+lastFour;
};
this.decrypt=function(encryptedData){
return encryptedData;
};
}]);
})();