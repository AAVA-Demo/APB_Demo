(function(){
'use strict';
angular.module('creditCardApp').factory('transactionDataFactory',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
return{
getHistoricalTransactions:function(userId,startDate,endDate){
const deferred=$q.defer();
$http.get(API_CONFIG.baseUrl+API_CONFIG.endpoints.transactionsHistory,{params:{userId:userId,startDate:startDate,endDate:endDate}})
.then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
};
}]);
})();