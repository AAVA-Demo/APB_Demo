(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataFactory',['$http','$log','API_CONFIG',function($http,$log,API_CONFIG){
return{fetchCardData:function(){
return $http.get(API_CONFIG.BASE_URL+API_CONFIG.ENDPOINTS.CARDS_SUMMARY).then(function(response){
return response.data;}).catch(function(error){
$log.error('Error fetching card data',error);
return{totalCreditLimit:50000,availableCredit:30000,cards:[{cardId:'c1',cardNumber:'**** **** **** 1234',cardType:'Visa',creditLimit:20000,currentBalance:5000,availableCredit:15000},{cardId:'c2',cardNumber:'**** **** **** 5678',cardType:'MasterCard',creditLimit:30000,currentBalance:15000,availableCredit:15000}]};
});}};
}]);
})();