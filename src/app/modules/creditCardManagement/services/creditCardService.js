(function(){
'use strict';
angular.module('creditCardManagement')
.service('CreditCardService',['$http','$q',function($http,$q){
const self=this;
self.getCards=function(userId,page){
const deferred=$q.defer();
$http.get('/api/cards',{params:{userId:userId,page:page}}).then(function(response){
deferred.resolve(response.data);
}).catch(function(err){
deferred.reject(err);
});
return deferred.promise;
};
}]);
})();