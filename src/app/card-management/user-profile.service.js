(function(){
'use strict';
angular.module('creditCardApp').service('UserProfileService',['$http','$q','AuthService',function($http,$q,AuthService){
var self=this;
var cachedProfile=null;
self.getUserProfile=function(){
if(cachedProfile){
return $q.resolve(cachedProfile);
}
return $http({
method:'GET',
url:'/api/user/profile',
headers:{'Authorization':'Bearer '+AuthService.getToken()}
}).then(function(response){
var mockProfile={
userId:'user123',
userName:'John Doe',
email:'john.doe@example.com',
cardIds:['1','2','3']
};
cachedProfile=mockProfile;
return mockProfile;
},function(error){
return $q.reject(error);
});
};
}]);
})();