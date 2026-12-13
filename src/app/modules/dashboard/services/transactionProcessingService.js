(function(){
'use strict';
angular.module('dashboardModule').service('TransactionProcessingService',['$http','$q',function($http,$q){
const svc=this;
svc.getMonthlySpend=function(){
return $http.get('/api/transactions/monthly').then(function(response){
return response.data.total||0;
},function(err){
return $q.reject(err);
});
};
}]);
})();