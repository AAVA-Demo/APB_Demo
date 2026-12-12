(function(){
'use strict';
angular.module('analyticsModule').directive('categoryChart',['$timeout',function($timeout){
return{
restrict:'E',
scope:{data:'='},
template:'<canvas id="categoryChart" width="400" height="200"></canvas>',
link:function(scope,element,attrs){
let chart=null;
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
$timeout(function(){
const ctx=document.getElementById('categoryChart');
if(chart){
chart.destroy();
}
const labels=newData.map(function(d){return d.category;});
const values=newData.map(function(d){return d.amount;});
const colors=['#e74c3c','#3498db','#2ecc71','#f39c12','#9b59b6','#1abc9c','#e67e22','#34495e','#95a5a6'];
chart=new Chart(ctx,{
type:'doughnut',
data:{labels:labels,datasets:[{data:values,backgroundColor:colors,borderWidth:1}]},
options:{responsive:true,maintainAspectRatio:true,legend:{position:'right'},tooltips:{callbacks:{label:function(tooltipItem,data){const label=data.labels[tooltipItem.index];
const value=data.datasets[0].data[tooltipItem.index];
return label+': ₹'+value.toLocaleString();}}}}
});
},100);
}
},true);
}
};
}]);
})();