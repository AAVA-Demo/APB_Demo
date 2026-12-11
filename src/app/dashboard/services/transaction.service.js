(function(){
'use strict';
angular.module('dashboard')
.service('TransactionService',['$http','$q','NotificationService',function($http,$q,NotificationService){
var self=this;
self.getMonthlySpend=function(){
var deferred=$q.defer();
$http.get('/api/transactions/monthly-spend').then(function(response){
deferred.resolve(response.data.monthlySpend||0);
},function(error){
NotificationService.showError('Failed to fetch monthly spend');
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();