(function(){
'use strict';
angular.module('creditCardApp').service('CardDataService',['$http','$q','AuthFactory',function($http,$q,AuthFactory){
var cache=null;
var apiBase='/api/users';
this.fetchUserCards=function(userId){
if(cache)return $q.resolve(cache);
var url=apiBase+'/'+userId+'/cards';
return $http.get(url,{headers:{Authorization:'Bearer '+AuthFactory.getToken()}}).then(function(res){
cache=res.data.map(function(c){
return{
cardId:c.cardId,
cardNumber:c.cardNumber,
cardType:c.cardType,
issuer:c.issuer,
creditLimit:c.creditLimit,
availableCredit:c.availableCredit,
outstandingAmount:c.outstandingAmount,
monthlySpend:c.monthlySpend,
utilizationRate:c.outstandingAmount&&c.creditLimit?(c.outstandingAmount/c.creditLimit*100).toFixed(2):0
};
});
return cache;
},function(err){
return $q.reject(err);
});
};
this.fetchCardsSummary=function(userId){
var url=apiBase+'/'+userId+'/cards/summary';
return $http.get(url,{headers:{Authorization:'Bearer '+AuthFactory.getToken()}}).then(function(res){
return res.data.map(function(c){
return{
cardId:c.cardId,
monthlySpend:c.monthlySpend||0,
creditLimit:c.creditLimit||0,
availableCredit:c.availableCredit||0,
outstandingAmount:c.outstandingAmount||0
};
});
},function(err){
return $q.reject(err);
});
};
this.clearCache=function(){
cache=null;
};
}]);
})();