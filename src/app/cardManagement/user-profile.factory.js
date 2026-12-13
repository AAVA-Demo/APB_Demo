(function(){
'use strict';
angular.module('cardManagement').factory('UserProfileFactory',['$q','AuthService',function($q,AuthService){
function getUserProfile(){
const userId=AuthService.getUserId();
const mockProfile={userId:userId,userName:'John Doe',email:'john.doe@example.com',linkedCardIds:['card_001','card_002','card_003']};
return $q.resolve(mockProfile);
}
return{getUserProfile:getUserProfile};
}]);
})();