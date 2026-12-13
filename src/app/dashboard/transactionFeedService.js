(function(){
'use strict';
angular.module('creditCardApp').service('TransactionFeedService',['$http','AuthFactory',function($http,AuthFactory){
this.getCurrentMonthTransactions=function(){
return $http.get('/api/transactions/current-month',{headers:{Authorization:'Bearer '+AuthFactory.getToken()}}).then(function(res){return res.data;});
};
}]);
})();