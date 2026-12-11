(function() {
'use strict';
angular.module('creditCardApp').service('cardMetadataService', ['$q', 'apiService', function($q, apiService) {
const mockMetadata = [
{cardId: 'C001', cardName: 'Platinum Rewards', cardType: 'Visa', rewardsProgram: '2% Cashback', benefits: ['Cashback', 'Purchase Protection']},
{cardId: 'C002', cardName: 'Travel Elite', cardType: 'Mastercard', rewardsProgram: '3x Travel Miles', benefits: ['Travel Miles', 'Airport Lounge']},
{cardId: 'C003', cardName: 'Cashback Plus', cardType: 'Visa', rewardsProgram: '1.5% Cashback', benefits: ['Cashback', 'Extended Warranty']}
];
let cachedMetadata = null;
this.getCardMetadata = function() {
if (cachedMetadata) {
return $q.resolve(cachedMetadata);
}
return apiService.get('/cards/metadata').then(function(data) {
cachedMetadata = data;
return data;
}).catch(function() {
cachedMetadata = mockMetadata;
return $q.resolve(mockMetadata);
});
};
}]);
})();