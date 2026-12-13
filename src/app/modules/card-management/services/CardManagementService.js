(function() {
'use strict';
angular.module('creditCardApp')
.service('CardManagementService', ['UserProfileService', 'CardDataApiFactory', '$q', function(UserProfileService, CardDataApiFactory, $q) {
var self = this;
self.getUserCards = function() {
return UserProfileService.getProfile()
.then(function(profile) {
var cardPromises = [];
angular.forEach(profile.cardIds, function(cardId) {
cardPromises.push(CardDataApiFactory.getCardDetails(cardId));
});
return $q.all(cardPromises);
})
.catch(function(error) {
return $q.reject(error);
});
};
}]);
})();