(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataFactory',['$resource','$q',function($resource,$q){
const apiEndpoint='/api/cards/summary/:userId';
const CardResource=$resource(apiEndpoint,{userId:'@userId'},{get:{method:'GET',isArray:false}});
const mockData=function(userId){
return{
userId:userId,
cards:[{cardId:'c1',currentBalance:1500,creditLimit:10000,monthlyTransactionTotal:2500},{cardId:'c2',currentBalance:800,creditLimit:5000,monthlyTransactionTotal:1200},{cardId:'c3',currentBalance:200,creditLimit:3000,monthlyTransactionTotal:600}]
};
};
return{
getCardSummary:function(userId){
const deferred=$q.defer();
deferred.resolve(mockData(userId));
return deferred.promise;
}
};
}]);
})();