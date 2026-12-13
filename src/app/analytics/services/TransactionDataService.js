(function(){
'use strict';
angular.module('spendingAnalytics').service('TransactionDataService',['$http','$q',function($http,$q){
var vm=this;
vm.getTransactions=function(userId,dateRange){
var startDate=dateRange.startDate;
var endDate=dateRange.endDate;
return $http.get('/api/transactions?userId='+userId+'&startDate='+startDate+'&endDate='+endDate).then(function(response){
return response.data;
});
};
}]);
})();