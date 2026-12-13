(function(){
'use strict';
angular.module('creditCardApp').service('TransactionSummaryService',['$http','AuthFactory',function($http,AuthFactory){
this.getMonthlySummary=function(){
return $http.get('/api/transactions/summary',{headers:{Authorization:'Bearer '+AuthFactory.getToken()}}).then(function(res){return res.data;});
};
}]);
})();