(function(){
'use strict';
angular.module('creditCardApp').service('UserProfileService',['$http','$q','API_ENDPOINTS',function($http,$q,API_ENDPOINTS){
var self=this;
var mockProfile={userId:'user-001',userName:'John Doe',email:'john.doe@example.com',cardIds:['card-001','card-002','card-003']};
self.getUserProfile=function(){
var deferred=$q.defer();
setTimeout(function(){
deferred.resolve(angular.copy(mockProfile));
},200);
return deferred.promise;
};
}]);
})();