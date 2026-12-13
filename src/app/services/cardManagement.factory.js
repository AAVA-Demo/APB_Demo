(function(){
'use strict';
angular.module('creditCardApp').factory('CardManagementFactory',CardManagementFactory);
CardManagementFactory.$inject=['$http','$q','API_CONFIG'];
function CardManagementFactory($http,$q,API_CONFIG){
var mockCardDetails=[{cardId:'CC001',cardNumber:'****1234',cardType:'Visa',cardHolderName:'John Doe',expiryDate:'12/2026'},{cardId:'CC002',cardNumber:'****5678',cardType:'MasterCard',cardHolderName:'Jane Smith',expiryDate:'08/2025'},{cardId:'CC003',cardNumber:'****9012',cardType:'Amex',cardHolderName:'Bob Johnson',expiryDate:'03/2027'}];
return{fetchCardDetails:function(){
var deferred=$q.defer();
setTimeout(function(){
deferred.resolve(angular.copy(mockCardDetails));
},300);
return deferred.promise;
}};
}
})();