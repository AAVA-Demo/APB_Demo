(function(){
'use strict';
angular.module('portfolioManagement').service('CardAnalyticsService',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
const self=this;
self.getAnalytics=function(cardId){
const deferred=$q.defer();
const url=API_CONFIG.baseUrl+API_CONFIG.endpoints.cardAnalytics.replace(':cardId',cardId);
$http.get(url).then(function(response){
deferred.resolve(response.data);
}).catch(function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();