(function(){
'use strict';
angular.module('creditCardApp').service('CardApiService',['$http','API_CONFIG',function($http,API_CONFIG){
this.fetchCards=function(){
return $http.get(API_CONFIG.BASE_URL+API_CONFIG.ENDPOINTS.CARDS).then(function(response){
return response.data;}).catch(function(error){
return[{cardId:'c1',cardNumber:'**** **** **** 1234',cardType:'Visa',cardholderName:'John Doe',expiryDate:'12/25',creditLimit:20000,currentBalance:5000,availableCredit:15000,utilizationPercentage:25,status:'Active',issuer:'Bank A'},{cardId:'c2',cardNumber:'**** **** **** 5678',cardType:'MasterCard',cardholderName:'John Doe',expiryDate:'06/26',creditLimit:30000,currentBalance:15000,availableCredit:15000,utilizationPercentage:50,status:'Active',issuer:'Bank B'},{cardId:'c3',cardNumber:'**** **** **** 9012',cardType:'Amex',cardholderName:'John Doe',expiryDate:'09/24',creditLimit:15000,currentBalance:3000,availableCredit:12000,utilizationPercentage:20,status:'Active',issuer:'Bank C'}];});
};
this.fetchCardById=function(cardId){
return $http.get(API_CONFIG.BASE_URL+API_CONFIG.ENDPOINTS.CARDS+'/'+cardId).then(function(response){
return response.data;}).catch(function(error){
return{cardId:cardId,cardNumber:'**** **** **** 1234',cardType:'Visa',cardholderName:'John Doe',expiryDate:'12/25',creditLimit:20000,currentBalance:5000,availableCredit:15000,utilizationPercentage:25,status:'Active',issuer:'Bank A'};});
};
}]);
})();