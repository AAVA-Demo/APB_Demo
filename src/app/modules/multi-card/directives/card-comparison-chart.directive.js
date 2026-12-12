(function(){
'use strict';
angular.module('multiCardModule').directive('cardComparisonChart',cardComparisonChart);
cardComparisonChart.$inject=['$timeout'];
function cardComparisonChart($timeout){
return{restrict:'E',scope:{comparisonData:'='},template:'<div><canvas id="comparisonChart" width="400" height="200"></canvas></div>',link:function(scope,element,attrs){
let chartInstance=null;
scope.$watch('comparisonData',function(newData){
if(newData&&newData.cards){
$timeout(function(){
const ctx=element.find('canvas')[0].getContext('2d');
if(chartInstance){
chartInstance.destroy();
}
const labels=newData.cards.map(c=>c.cardType);
chartInstance=new Chart(ctx,{type:'bar',data:{labels:labels,datasets:[{label:'Utilization %',data:newData.metrics.utilizationRates,backgroundColor:'rgba(54,162,235,0.6)'},{label:'Available Credit',data:newData.metrics.availableCredits,backgroundColor:'rgba(75,192,192,0.6)'}]},options:{responsive:true,scales:{y:{beginAtZero:true}}}});
},100);
}
},true);
scope.$on('$destroy',function(){
if(chartInstance){
chartInstance.destroy();
}
});
}};
}
})();