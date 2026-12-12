(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionDataService',['$http','$q',function($http,$q){
const API_BASE='/api';
return{
getMonthlySpend:function(cardId,month){
const deferred=$q.defer();
$http.get(`${API_BASE}/transactions/spend`,{params:{cardId:cardId,month:month}}).then(function(response){
const spendAnalysis={
cardId:response.data.cardId,
month:response.data.month,
totalSpend:response.data.totalSpend,
transactionCount:response.data.transactionCount,
categoryBreakdown:response.data.categoryBreakdown||[]
};
deferred.resolve(spendAnalysis);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
};
}]);
})();