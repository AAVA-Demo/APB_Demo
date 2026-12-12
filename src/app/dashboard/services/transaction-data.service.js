(function(){
'use strict';
angular.module('dashboardModule').service('TransactionDataService',['$http','API_CONFIG',function($http,API_CONFIG){
const baseUrl=API_CONFIG.baseUrl+API_CONFIG.endpoints.transactionsMonthly;
this.getMonthlySpend=function(){
return $http.get(baseUrl).then(function(response){
return response.data.totalSpend||0;
});
};
}]);
})();