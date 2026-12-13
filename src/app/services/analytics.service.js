(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsService',['TransactionApiFactory','CategoryService','$q',function(TransactionApiFactory,CategoryService,$q){
const self=this;
self.getSpendingData=function(){
const deferred=$q.defer();
TransactionApiFactory.getAnalyticsData().then(function(response){
const transactions=CategoryService.enrichWithCategories(response.data);
deferred.resolve(transactions);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();