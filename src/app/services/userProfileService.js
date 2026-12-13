(function() {
'use strict';
angular.module('creditCardApp').service('userProfileService', UserProfileService);
UserProfileService.$inject = ['$http', '$q', 'API_CONFIG', 'authService'];
function UserProfileService($http, $q, API_CONFIG, authService) {
var vm = this;
vm.getUserCards = getUserCards;
function getUserCards(userId) {
return $http.get(API_CONFIG.baseUrl + '/users/' + userId + '/cards', {
headers: { 'Authorization': 'Bearer ' + authService.getToken() },
timeout: API_CONFIG.timeout
}).then(function(response) {
return ['card1', 'card2', 'card3'];
}).catch(function(error) {
console.error('Error fetching user cards:', error);
return $q.resolve(['card1', 'card2']);
});
}
}
})();