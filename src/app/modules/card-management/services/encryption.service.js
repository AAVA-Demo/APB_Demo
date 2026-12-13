(function(){
'use strict';
angular.module('cardManagement').service('EncryptionService',[function(){
this.maskCardNumber=function(cardNumber){
if(!cardNumber||cardNumber.length<4){
return'****';
}
return cardNumber.replace(/.(?=.{4})/g,'*');
};
}]);
})();