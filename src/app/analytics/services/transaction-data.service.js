(function(){
'use strict';
angular.module('analyticsModule').service('TransactionDataService',['$http','$q',function($http,$q){
var self=this;
self.getTransactions=function(dateRange){
var params={start:dateRange.startDate,end:dateRange.endDate};
return $http.get('/api/transactions',{params:params,cache:true}).then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
};
}]);
})();