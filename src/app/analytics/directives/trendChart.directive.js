(function(){
'use strict';
angular.module('analytics').directive('trendChart',[function(){
return{restrict:'E',scope:{data:'='},template:'<div class="chart-container"><canvas id="trendChart"></canvas></div>',link:function(scope,element,attrs){
let chart=null;
scope.$watch('data',function(newData){
if(!newData||newData.length===0)return;
const canvas=element.find('canvas')[0];
const ctx=canvas.getContext('2d');
if(chart){
chart.destroy();
}
const labels=newData.map(d=>d.month);
const values=newData.map(d=>d.totalSpend);
chart=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:values,borderColor:'#36A2EB',backgroundColor:'rgba(54,162,235,0.2)',fill:true,tension:0.4}]},options:{responsive:true,maintainAspectRatio:false,scales:{y:{beginAtZero:true,ticks:{callback:function(value){
return'₹'+value.toLocaleString('en-IN');}}}},tooltips:{callbacks:{label:function(tooltipItem){
return'Spend: ₹'+tooltipItem.yLabel.toLocaleString('en-IN',{minimumFractionDigits:2});}}}}}); },true);
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}};
}]);
})();