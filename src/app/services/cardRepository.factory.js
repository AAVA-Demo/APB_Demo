(function(){
'use strict';
angular.module('creditCardApp').factory('CardRepositoryFactory',['$http','$q','AuthService',function($http,$q,AuthService){
var mockCards=[{cardId:'c1',userId:'u1',cardNumber:'****1234',cardType:'Visa',balance:2500,creditLimit:10000,availableCredit:7500,outstandingAmount:2500,expiryDate:'12/25',isActive:true},{cardId:'c2',userId:'u1',cardNumber:'****5678',cardType:'MasterCard',balance:1200,creditLimit:5000,availableCredit:3800,outstandingAmount:1200,expiryDate:'06/26',isActive:true},{cardId:'c3',userId:'u1',cardNumber:'****9012',cardType:'Visa',balance:800,creditLimit:8000,availableCredit:7200,outstandingAmount:800,expiryDate:'03/27',isActive:true}];
return{
fetchCards:function(userId){
var deferred=$q.defer();
setTimeout(function(){
deferred.resolve(mockCards.filter(function(c){return c.userId===userId;}));
},50);
return deferred.promise;
}
};
}]);
})();