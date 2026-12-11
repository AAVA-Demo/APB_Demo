(function(){
'use strict';
angular.module('cardManagement')
.service('SpendAnalysisService',['$http','$q','NotificationService',function($http,$q,NotificationService){
var self=this;
self.getCardSpendSummary=function(cardIds){
var deferred=$q.defer();
var params={cardIds:cardIds.join(',')};
$http.get('/api/cards/spend',{params:params}).then(function(response){
deferred.resolve(response.data);
},function(error){
NotificationService.showError('Failed to fetch spend analysis');
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();