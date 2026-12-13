(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardApiFactory',['$http','$q',function($http,$q){
const mockCards=[{cardId:'CC001',cardName:'Visa Platinum',cardNumber:'**** **** **** 1234',cardType:'Visa',creditLimit:50000,currentBalance:15000,outstandingAmount:15000},{cardId:'CC002',cardName:'Mastercard Gold',cardNumber:'**** **** **** 5678',cardType:'Mastercard',creditLimit:30000,currentBalance:8000,outstandingAmount:8000},{cardId:'CC003',cardName:'Amex Blue',cardNumber:'**** **** **** 9012',cardType:'Amex',creditLimit:40000,currentBalance:12000,outstandingAmount:12000}];
return{fetchCreditCards:function(){return $q.resolve(mockCards);}};
}]);
})();