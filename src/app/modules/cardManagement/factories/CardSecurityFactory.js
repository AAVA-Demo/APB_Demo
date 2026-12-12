(function(){
'use strict';
angular.module('cardManagement.module').factory('CardSecurityFactory',function(){
return{maskCardNumber:function(cardNumber){
if(!cardNumber||cardNumber.length<4){return '****';}
const last4=cardNumber.slice(-4);
return '****'+last4;
}};
});
})();