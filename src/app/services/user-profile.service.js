(function(){
'use strict';
angular.module('creditCardApp').service('UserProfileService',['$http','$q','AuthService',function($http,$q,AuthService){
var self=this;
self.getUserProfile=function(){
return $http({method:'GET',url:'/api/user/profile',headers:AuthService.getAuthHeaders()}).then(function(response){
return response.data;
},function(error){
return self._getMockProfile();
});
};
self._getMockProfile=function(){
return{userId:'user123',userName:'John Doe',email:'john.doe@example.com',cardIds:['1','2','3']};
};
}]);
})();