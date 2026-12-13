(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardApiFactory',['$http','$q','AuthService',function($http,$q,AuthService){
const mockCards=[{cardId:'1',cardNumber:'****1234',cardType:'Visa',totalLimit:50000,outstandingAmount:15000},{cardId:'2',cardNumber:'****5678',cardType:'Mastercard',totalLimit:30000,outstandingAmount:5000}];
return{getAllCards:function(){
const deferred=$q.defer();
setTimeout(function(){
deferred.resolve(mockCards);
},500);
return deferred.promise;
}};
}]);
})();