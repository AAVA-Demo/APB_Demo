(function(){
'use strict';
angular.module('trends.module').directive('trendChart',[function(){
return{
restrict:'E',scope:{data:'='},template:'<canvas id="trendChart" width="400" height="200"></canvas>',link:function(scope,element,attrs){
let chart=null;
function renderChart(data){
if(!data||!data.trends)return;
const labels=data.trends.map(t=>t.month);
const spendData=data.trends.map(t=>t.totalSpend);
const ctx=element.find('canvas')[0].getContext('2d');
if(chart){
chart.destroy();
}
chart=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:spendData,borderColor:'rgb(75,192,192)',backgroundColor:'rgba(75,192,192,0.2)',tension:0.1}]},options:{responsive:true,scales:{y:{beginAtZero:true}}}});
}
scope.$on('trendDataUpdated',function(event,data){
renderChart(data);
});
scope.$watch('data',function(newVal){
if(newVal){
renderChart(newVal);
}
});
}
};
}]);
})();