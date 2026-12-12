(function(){
'use strict';
angular.module('dashboardModule').factory('TransactionService',['$http','$q',function($http,$q){
var factory={};
factory.getMonthlyTransactions=function(){
var deferred=$q.defer();
$http.get('/api/transactions',{params:{period:'monthly'}}).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
factory.mockMonthlyData=function(){
var total=18700;
return{totalMonthlySpend:total,outstandingTotal:33000};
};
return factory;
}]);
})();