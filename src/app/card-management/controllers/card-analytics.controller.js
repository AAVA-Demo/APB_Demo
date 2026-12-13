(function() {
'use strict';
angular.module('creditCard.management').controller('CardAnalyticsController', ['$scope', '$routeParams', 'CardDataService', 'CardAnalyticsService', function($scope, $routeParams, CardDataService, CardAnalyticsService) {
const vm = this;
vm.card = null;
vm.analytics = null;
vm.loading = true;
vm.error = null;
const cardId = $routeParams.cardId;
activate();
function activate() {
CardDataService.getCardById(cardId).then(card => {
vm.card = card;
return CardAnalyticsService.getCardSpend(cardId);
}).then(analytics => {
vm.analytics = analytics;
vm.loading = false;
}).catch(err => {
vm.error = 'Failed to load card details';
vm.loading = false;
});
}
}]);
})();