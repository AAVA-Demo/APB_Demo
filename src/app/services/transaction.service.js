(function(){
'use strict';
angular.module('creditCardDashboard').service('TransactionService',['$http','$q',function($http,$q){
var service=this;
var apiEndpoint='/api/transactions';
service.getMonthlyTransactions=function(){
var currentMonth=new Date().toISOString().slice(0,7);
return $http.get(apiEndpoint,{params:{month:currentMonth}}).then(function(response){
return response.data;
}).catch(function(err){
return $q.reject(err);
});
};
}]);
})();