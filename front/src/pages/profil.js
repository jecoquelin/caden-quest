import '../style/css/profil.css';
import TransitionSlide from '../transitionSlide';

function CreationPersonnage() {
    return (
        <div className='profil'>
            <h1>SALUT</h1>
        </div>
    );
}

export default TransitionSlide(CreationPersonnage);