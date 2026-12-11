(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardApiFactory',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
var mockCards=[{cardId:'1',cardNumber:'**** **** **** 1234',cardType:'Visa',cardHolderName:'John Doe',creditLimit:50000,availableCredit:30000,outstandingBalance:20000,monthlySpend:5000,expiryDate:'12/25',status:'Active'},{cardId:'2',cardNumber:'**** **** **** 5678',cardType:'MasterCard',cardHolderName:'John Doe',creditLimit:30000,availableCredit:15000,outstandingBalance:15000,monthlySpend:3000,expiryDate:'06/26',status:'Active'}];
return{
getCards:function(){
return $q.resolve(mockCards);
},
fetchAllCards:function(token){
return $q.resolve({userId:'user123',cards:mockCards,totalCards:mockCards.length});
}
};
}]);
})();