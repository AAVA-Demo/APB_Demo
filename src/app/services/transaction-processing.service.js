(function(){
'use strict';
angular.module('creditCardApp').service('TransactionProcessingService',['$http','$q','AuthService',function($http,$q,AuthService){
var self=this;
var apiBase='/api';
self.getMonthlySpend=function(userId){
var deferred=$q.defer();
$http({
method:'GET',
url:apiBase+'/transactions/monthly-summary',
params:{userId:userId},
headers:{'Authorization':'Bearer '+AuthService.getToken()}
}).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();