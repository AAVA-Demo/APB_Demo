(function(){
'use strict';
angular.module('creditCardApp').service('UserProfileService',['$http','$q',function($http,$q){
var self=this;
self.fetchProfile=function(){
var deferred=$q.defer();
$http.get('/api/user/profile').then(function(response){
deferred.resolve(response.data);
},function(error){
var mockProfile={
userId:'U001',
name:'John Doe',
email:'john.doe@example.com',
linkedCards:['C001','C002','C003']
};
deferred.resolve(mockProfile);
});
return deferred.promise;
};
}]);
})();