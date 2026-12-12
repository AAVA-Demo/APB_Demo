(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataFactory',['$http','$q','AuthService',function($http,$q,AuthService){
var apiBase='/api';
var mockData=[{cardId:'c1',cardNumber:'****1234',balance:2500,creditLimit:10000,outstandingAmount:2500},{cardId:'c2',cardNumber:'****5678',balance:1200,creditLimit:5000,outstandingAmount:1200},{cardId:'c3',cardNumber:'****9012',balance:800,creditLimit:8000,outstandingAmount:800}];
return{
fetchCardData:function(){
var deferred=$q.defer();
setTimeout(function(){
deferred.resolve(mockData);
},100);
return deferred.promise;
}
};
}]);
})();