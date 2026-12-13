(function(){
'use strict';
angular.module('creditCardApp').factory('CardDataFactory',['$http','$q','AuthService',function($http,$q,AuthService){
const mockCards=[{cardId:'1',userId:'user123',cardNumber:'****1234',cardType:'Visa',bankName:'Bank A',totalLimit:50000,outstandingAmount:15000,availableCredit:35000},{cardId:'2',userId:'user123',cardNumber:'****5678',cardType:'Mastercard',bankName:'Bank B',totalLimit:30000,outstandingAmount:5000,availableCredit:25000}];
return{getCards:function(){
const deferred=$q.defer();
setTimeout(function(){
deferred.resolve(mockCards);
},500);
return deferred.promise;
}};
}]);
})();