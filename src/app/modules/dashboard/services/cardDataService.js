(function(){
'use strict';
angular.module('dashboardModule')
.service('CardDataService',['$http','$q',function($http,$q){
const self=this;
self.getCardSummary=function(userId){
const deferred=$q.defer();
$http.get('/api/cards/summary',{params:{userId:userId}}).then(function(response){
deferred.resolve(response.data);
}).catch(function(err){
deferred.reject(err);
});
return deferred.promise;
};
}]);
})();