(function(){
'use strict';
angular.module('dashboard')
.service('CreditCardService',['$http','$q','NotificationService',function($http,$q,NotificationService){
var self=this;
self.getAllCards=function(){
var deferred=$q.defer();
$http.get('/api/cards').then(function(response){
deferred.resolve(response.data);
},function(error){
NotificationService.showError('Failed to fetch credit cards');
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();